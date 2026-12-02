import { describe, it, expect } from 'vitest'
import { extractPlainTextFromJSON } from '../../src/notes/NoteUtils';

// Test to check whether the function extracts plain text from JSON
describe('extractPlainTextFromJSON', () => {

    it('should return an empty string when input is null', () => {
        expect(extractPlainTextFromJSON(null)).toBe('');
    });

    it('should return an empty string when input is undefined', () => {
        expect(extractPlainTextFromJSON(undefined)).toBe('');
    });

    it('should return an empty string when input is empty', () => {
        expect(extractPlainTextFromJSON('')).toBe('');
    });
    
    it('should return an empty string when given invalid JSON', () => {
        expect(extractPlainTextFromJSON('{not valid JSON')).toBe('');
    });

    it('should extract plain text from valid Lexical JSON', () => {
        const jsonState = JSON.stringify({
            root: {
                children: [
                    {
                        children: [
                            {
                                detail: 0,
                                format: 0,
                                mode: 'normal',
                                style: '',
                                text: 'This is a test',
                                type: 'text',
                                version: 1
                            }
                        ],
                        direction: 'ltr',
                        format: '',
                        indent: 0,
                        type: 'paragraph',
                        version: 1
                    }
                ],
                direction: 'ltr',
                format: '',
                indent: 0,
                type: 'root',
                version: 1
            }
        });

        expect(extractPlainTextFromJSON(jsonState)).toBe('This is a test');
    });

    it('should extract plain text from multiple formatted text nodes', () => {
        const jsonState = JSON.stringify({
            root: {
                children: [
                    {
                        children: [
                            {
                                detail: 0,
                                format: 0,
                                mode: 'normal',
                                style: '',
                                text: 'Hello ',
                                type: 'text',
                                version: 1
                            },
                            {
                                detail: 0,
                                format: 1,
                                mode: 'normal',
                                style: '',
                                text: 'world',
                                type: 'text',
                                version: 1
                            }
                        ],
                        direction: 'ltr',
                        format: '',
                        indent: 0,
                        type: 'paragraph',
                        version: 1
                    }
                ],
                direction: 'ltr',
                format: '',
                indent: 0,
                type: 'root',
                version: 1
            }
        });

        expect(extractPlainTextFromJSON(jsonState)).toBe('Hello world');
    });

});