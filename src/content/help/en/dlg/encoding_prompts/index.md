# Encoding prompts

EmEditor displays one of these dialog boxes when a file cannot be opened or saved in the current [encoding](../../glossary/encoding) without losing data. A wrong choice can corrupt the file, so choose an option as described here.

## If you are not sure

- **When you open a file:** Select **Select encoding from list**, and try the encoding that the file was saved in. If the file is not text, such as an image or a program, select one of the **Binary** options. If you only want to read the file, you can also select **Continue opening as current encoding**, but do not save it.
- **When you save a file:** Select **Save as Unicode (UTF-8 without signature)** or **Save as Unicode (UTF-8 with signature)**. UTF-8 can hold all characters. If another program needs the current encoding, click **Cancel**, and replace the characters that it cannot hold.

## When a file is opened

This dialog box displays one of these messages:

- **Some characters cannot be converted using the specified encoding.** The file contains bytes that are not valid in the current encoding. The file was probably saved in another encoding, or it is damaged.
- **The file contains null characters (00H).** The file is probably not a text file, or it is a UTF-16 file without a signature.

EmEditor displays these messages when the **Prompt if an invalid character is found** and **Prompt if a null character is found** check boxes are set on the [**File** page](../properties/file/index) of configuration properties.

### Open as Binary (ASCII view) radio button

Opens the file as binary data, with one character for each byte. No byte is changed.

### Open as Binary (Hexadecimal view) radio button

Opens the file as binary data, with a hexadecimal number for each byte. No byte is changed.

### Select encoding from list radio button

Lets you select another encoding, and opens the file again with it.

### Continue opening as current encoding radio button

Opens the file in the encoding shown next to **Current encoding**. The characters that are not valid are displayed as other characters. The file will be corrupted if you save it in this encoding.

### Jump to the first invalid character checkbox

Moves the cursor to the first invalid character after the file is opened. This option is available only when **Continue opening as current encoding** is selected.

### Apply to all checkbox

Uses the same choice for all the files that are being opened. It is available only when EmEditor opens two or more files.

### Cancel button

Does not open the file.

## When a file is saved

This dialog box displays the message **This document contains characters that will be lost if you save it using the selected encoding.** For example, Japanese text cannot be saved in the Western European encoding.

### Save as Unicode (UTF-16LE with signature) radio button

Saves the document as UTF-16LE. Many programs other than Windows programs do not expect this encoding.

### Save as Unicode (UTF-8 with signature) radio button

Saves the document as UTF-8, with a signature (BOM) at the beginning of the file.

### Save as Unicode (UTF-8 without signature) radio button

Saves the document as UTF-8 without a signature. This is the usual encoding of web pages and source code.

### Select encoding from list radio button

Opens the **Save As** dialog box, where you can select another encoding.

### Continue Saving as Current Encoding radio button

Saves the document in the encoding shown next to **Current encoding**. The characters that this encoding cannot hold are lost in the file.

### Cancel button

Does not save the document, and moves the cursor to the first character that cannot be saved.

## See Also

- [**File** page](../properties/file/index)
- [**Encodings** page](../customize/encodings/index)
