# 支持 JavaScript 或 VBScript (功能)

EmEditor 没有自己专用的宏语言。宏使用 JavaScript 或 VBScript，因此你可以运用从网页或 Windows 脚本中学到的知识。如果你不了解这些语言，可以先[录制宏](../tutorial/tutorial_record)，以后再进行更改。

| | JavaScript | VBScript {{win}} |
| --- | --- | --- |
| 文件扩展名 | `.jsee` | `.vbee` |
| Windows | 支持 | 支持，直到 Microsoft 移除 VBScript |
| Mac | 支持 | 不支持 |

建议用 JavaScript 编写新的宏。Microsoft 已弃用 VBScript，并计划在将来的 Windows 版本中将其移除。要改写旧的宏，请参阅[将 VBScript 宏改写为 JavaScript (教程)](../tutorial/tutorial_vbscript)。

在 Windows 上，JavaScript 宏可以在两种引擎上运行。请参阅[JScript 和 V8 (功能)](engines)。
