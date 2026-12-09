import { describe, it, expect, vi, beforeEach} from 'vitest'
import { setFontFamily } from '../../../../src/components/Toolbar/font-family/FontFamilyHelpers';
import { createEditorWithText, selectValidRange } from '../../../test-helpers/lexicalTestHelper';
import * as selection from "@lexical/selection";


vi.mock("@lexical/selection", { spy: true });

// Test font family formatting with valid and invalid selections
describe('setFontFamily', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    })

    it('should not change the font if no valid range can be found', () => {
        const editor = createEditorWithText("Hello world!");
        const font = 'Times New Roman';

        setFontFamily(editor, font);
        expect(selection.$patchStyleText).not.toHaveBeenCalled();
    })

    it('should change font when given valid range and font', () => {
        const editor = createEditorWithText("Hello world, this is a test");
        const font = 'Times New Roman';

        selectValidRange(editor, 0, 5);
        setFontFamily(editor, font);
        expect(selection.$patchStyleText).toHaveBeenCalledWith(
            expect.anything(),
            {"font-family": font}
        )
    })
})