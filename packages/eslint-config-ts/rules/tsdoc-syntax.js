/*
 * Ported from eslint-plugin-tsdoc 0.5.4 (https://github.com/microsoft/tsdoc, eslint-plugin/src).
 * Copyright (c) Microsoft Corporation. Licensed under the MIT license:
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy of this software and
 * associated documentation files (the "Software"), to deal in the Software without restriction,
 * including without limitation the rights to use, copy, modify, merge, publish, distribute,
 * sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all copies or
 * substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT
 * NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
 * DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT
 * OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
 *
 * Why a copy: the plugin depends on `@typescript-eslint/utils` ~8.56, whose typescript peer is
 * `<6.0.0`, while this package requires TypeScript 6. The plugin used it for one fallback call,
 * `ESLintUtils.getParserServices`, which ESLint 10 does not need: `context.sourceCode.parserServices`
 * is always there. The copy drops that dependency and the plugin's no-op debug logger, and keeps the
 * rule, its messages and its `tsdoc.json` lookup as they were.
 */
import path from 'node:path';
import { TextRange, TSDocConfiguration, TSDocParser } from '@microsoft/tsdoc';
import tsdocConfig from '@microsoft/tsdoc-config';

const { TSDocConfigFile } = tsdocConfig;

/** A cached `tsdoc.json` is checked for changes after this long, and dropped after CACHE_EXPIRE_MS. */
const CACHE_CHECK_INTERVAL_MS = 3 * 1000;
const CACHE_EXPIRE_MS = 20 * 1000;
/** The cache is cleared past this many entries, so a long editor session does not leak. */
const CACHE_MAX_SIZE = 100;

/** Key: the `tsdoc.json` path, or the source folder plus `/` when there is none. */
const cachedConfigs = new Map();

function getConfigFile(sourceFilePath, rootDirectory) {
  const sourceFileFolder = path.dirname(path.resolve(sourceFilePath));
  const configFilePath = rootDirectory
    ? path.join(rootDirectory, TSDocConfigFile.FILENAME)
    : TSDocConfigFile.findConfigPathForFolder(sourceFileFolder);
  const cacheKey = configFilePath || sourceFileFolder + '/';
  const now = performance.now();

  let cached = cachedConfigs.get(cacheKey);
  if (cached) {
    const loadAge = now - cached.loadTime;
    const checkAge = now - cached.lastCheckTime;
    if (loadAge > CACHE_EXPIRE_MS || loadAge < 0) {
      cached = undefined;
      cachedConfigs.delete(cacheKey);
    } else if (checkAge > CACHE_CHECK_INTERVAL_MS || checkAge < 0) {
      cached.lastCheckTime = now;
      if (cached.configFile.checkForModifiedFiles()) {
        cached = undefined;
        cachedConfigs.delete(cacheKey);
      }
    }
  }
  if (!cached) {
    if (cachedConfigs.size > CACHE_MAX_SIZE) cachedConfigs.clear();
    cached = { configFile: TSDocConfigFile.loadFile(configFilePath), lastCheckTime: now, loadTime: now };
    cachedConfigs.set(cacheKey, cached);
  }
  return cached.configFile;
}

/**
 * The folder whose `tsdoc.json` applies: the TypeScript program's `baseUrl` or current directory when
 * the parser has a program, else `parserOptions.tsconfigRootDir`, else the ESLint working directory.
 */
function getRootDirectory(context) {
  try {
    const program = context.sourceCode.parserServices?.program;
    const fromProgram = program?.getCompilerOptions().baseUrl ?? program?.getCurrentDirectory();
    if (fromProgram) return fromProgram;
  } catch {
    // No TypeScript program: fall through.
  }
  return context.languageOptions?.parserOptions?.tsconfigRootDir ?? context.cwd;
}

const tsdocMessages = {};
for (const messageId of new TSDocConfiguration().allTsdocMessageIds) {
  tsdocMessages[messageId] = `${messageId}: {{unformattedText}}`;
}

export default {
  meta: {
    type: 'problem',
    docs: {
      description: 'Validates that TypeScript documentation comments conform to the TSDoc standard',
      url: 'https://tsdoc.org/pages/packages/eslint-plugin-tsdoc',
    },
    schema: [],
    messages: {
      'error-loading-config-file': 'Error loading TSDoc config file:\n{{details}}',
      'error-applying-config': 'Error applying TSDoc configuration: {{details}}',
      ...tsdocMessages,
    },
  },
  create(context) {
    const tsdocConfiguration = new TSDocConfiguration();
    try {
      const configFile = getConfigFile(context.filename, getRootDirectory(context));
      if (!configFile.fileNotFound) {
        if (configFile.hasErrors) {
          context.report({
            loc: { line: 1, column: 1 },
            messageId: 'error-loading-config-file',
            data: { details: configFile.getErrorSummary() },
          });
        }
        try {
          configFile.configureParser(tsdocConfiguration);
        } catch (e) {
          context.report({
            loc: { line: 1, column: 1 },
            messageId: 'error-applying-config',
            data: { details: e.message },
          });
        }
      }
    } catch (e) {
      context.report({
        loc: { line: 1, column: 1 },
        messageId: 'error-loading-config-file',
        data: { details: `Unexpected exception: ${e.message}` },
      });
    }

    const parser = new TSDocParser(tsdocConfiguration);
    const { sourceCode } = context;
    return {
      Program() {
        for (const comment of sourceCode.getAllComments()) {
          if (comment.type !== 'Block' || !comment.range) continue;
          const textRange = TextRange.fromStringRange(sourceCode.text, comment.range[0], comment.range[1]);
          // The smallest doc comment is "/***/", and only one that starts with "/**" is TSDoc.
          if (textRange.length < 5 || textRange.buffer[textRange.pos + 2] !== '*') continue;
          for (const message of parser.parseRange(textRange).log.messages) {
            context.report({
              loc: {
                start: sourceCode.getLocFromIndex(message.textRange.pos),
                end: sourceCode.getLocFromIndex(message.textRange.end),
              },
              messageId: message.messageId,
              data: { unformattedText: message.unformattedText },
            });
          }
        }
      },
    };
  },
};
