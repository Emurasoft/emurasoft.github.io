# EE\_SAVE\_FILEA

保存文本到一个指定的文件中。文件名称被指定为一个 ANSI 字符串。你能明确地发送该消息或用
[Editor\_SaveFileA](../macro/editor_savefilea) 内联函数或 [Editor\_DocSaveFileA](../macro/editor_docsavefilea) 内联函数。

```cpp
EE_SAVE_FILEA
wParam = MAKEWPARAM( bReplace, (iDoc)+1 );
lParam = (LPARAM) (LPSTR) szFileName;
```

## 参数

`iDoc`

指定目标文档的索引。应当在 wParam 参数的高字处指定一个以 1 为基准的索引。如果 wParam 参数的高字处指定了 0，那么当前活动的文档就会成为目标文档。

`bReplace`

指定 TRUE 如果文本用一个指定的名称保存，并且 EmEditor 保留该文件名。另外，显示在 EmEditor 窗口上的标题也会被改变。指定 FALSE 如果保存了该文本的副本，并且 EmEditor 所保留的文件名称将不会被改变。

`szFileName`

指定一个完整的路径文件名称。如果该参数为 NULL，会显示 **另存为** 对话框，提示用户输入文件名称。

## 返回值

如果消息成功，返回值不是零。如果消息不成功，返回值是零。

## 支持版本

支持 EmEditor 3.00 或之后的版本。然而，iDoc 参数支持 EmEditor 5.00 或之后的版本。
