# 与他人共享宏 (教程)

宏是文本文件，因此你可以将它发送给其他人，或复制到另一台电脑。对方需要 EmEditor Professional 才能运行它。

## 共享之前

- **选择引擎。** 其他电脑的默认引擎可能不同。请在开头写上 `#language = "V8"` 或 `#language = "JScript"`。请参阅[JScript 和 V8 (功能)](../features/engines)。
- **附上所有文件。** 请将 [`#include`](../directive/include) 和 [`#icon`](../directive/icon) 指定的文件也一起发送。如果宏中只写了这些文件的名称而没有写文件夹，请将它们与宏放在同一个文件夹中。
- **不要写你自己的路径。** `C:\\Users\\...` 在每台电脑上都不同。下面的宏打开与宏位于同一文件夹中的文件：

```javascript
strFolder = ScriptFullName.substr( 0, ScriptFullName.length - ScriptName.length );
editor.OpenFile( strFolder + "list.txt", 0, eeOpenAllowNewWindow );
```

- **检查版本。** 旧版本中没有新的方法。如果 EmEditor 的版本过旧，下面的宏会停止运行：

```javascript
n = parseFloat( editor.Version );
if( n < 25 ) {
	alert( "此宏需要 EmEditor 25 或更高版本。" );
	Quit();
}
```

- **以带签名 (BOM) 的 UTF-8 保存。** 如果宏包含 ASCII 以外的字符，例如汉字，则需要这样做。
- **删除机密信息。** 不要在宏中留下密码或 API 密钥。
- **写明宏的功能。** 在开头写上注释，让他人知道宏会更改什么：

```javascript
// 删除所有行末的空格。用于当前文档。
document.selection.Replace( "[ \\t]+$", "", eeReplaceAll | eeFindReplaceRegExp );
```

## 使用他人的宏

宏可以读取、更改和删除文件，因此请在运行之前先阅读宏的内容，并且只运行你信任的宏。然后按照[运行宏文件](../../howto/macro/macro_run)中的步骤操作。

## 用于 Windows 和 Mac

许多宏在两者上都能运行。有关它们的差异，请参阅[Mac 上的宏](../../howto/mac/mac_macros)。

## 另请参阅

- [在多个宏中使用相同的代码 (教程)](tutorial_include)
- [为宏创建工具栏按钮 (教程)](tutorial_toolbar)
