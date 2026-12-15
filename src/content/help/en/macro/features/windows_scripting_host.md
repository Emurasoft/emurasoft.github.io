# Windows Script Host (Features)

EmEditor runs macros with the same script engines as the Windows Script Host (WSH), JScript and VBScript, so you can use various Windows Component Object Model (COM) objects. For example, you can perform regular expression searches using the RegExp object, manipulate files using the FileSystemObject object, create a shortcut or manipulate the Windows Registry using the WshShell object, or work with networking functions using the WshNetwork object. Additionally, you can create and execute a macro that utilizes an external application that supports Automation (such as Word and Excel) to copy a document created in EmEditor, then paste into, and print it from the external application.

## Notes

- EmEditor itself runs the macros, so the WScript object of the Windows Script Host is not available.
- COM objects are not available when a macro runs on the V8 engine, because V8 does not support ActiveXObject. Do not select V8 for a macro that needs them.
- On a Mac, only a few of these objects are available. See [Macros on a Mac](../../howto/mac/mac_macros).
