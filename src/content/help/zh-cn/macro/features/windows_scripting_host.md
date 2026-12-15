# Windows Script Host (功能)

EmEditor 使用与 Windows Script Host (WSH) 相同的脚本引擎（JScript 和 VBScript）运行宏，因此您可以使用各种 Windows 组件对象模型 (COM) 对象。例如，您可以用 RegExp 对象来执行正则表达式搜索，用 FileSystemObject 对象来操作文件，用 WshShell 对象来创建快捷方式或操作 Windows 注册表，或者用 WshNetwork 对象来使用网络功能。另外，您还可以创建并运行使用支持自动化的外部程序（例如 Word 和 Excel）的宏，复制 EmEditor 中创建的文档，粘贴到外部程序中并打印。

## 注意

- 宏由 EmEditor 自身运行，因此不能使用 Windows Script Host 的 WScript 对象。
- V8 不支持 ActiveXObject，因此用 V8 引擎运行的宏不能使用 COM 对象。对于需要 COM 对象的宏，请不要选择 V8。
- 在 Mac 上，只能使用其中的少数对象。请参考 [Mac 上的宏](../../howto/mac/mac_macros)。
