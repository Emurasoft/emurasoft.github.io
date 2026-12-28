# 编写宏

如果所需的操作无法[录制](macro_record)，你可以编写宏。宏是用 JavaScript 编写的小程序。{{pro}}

1. 创建新文档，然后输入以下行：

   ```javascript
   document.selection.Text = "Hello!";
   ```

2. 以 `.jsee` 扩展名保存文件，例如 `Hello.jsee`。
3. 在 **宏** 菜单上选择 [**设为当前宏**](../../cmd/macros/macro_select_this)。
4. 转到另一个文档，然后在 **宏** 菜单上选择 [**运行**](../../cmd/macros/quick_macro_run)。

该宏会在光标处输入“Hello!”。

## 示例

以下宏会在所选文本两侧添加标签：

```javascript
document.selection.Text = "<b>" + document.selection.Text + "</b>";
```

以下宏会将所有“cat”替换为“dog”，然后将多个连续空格改为一个空格：

```javascript
document.selection.Replace( "cat", "dog", eeFindReplaceCase | eeReplaceAll );
document.selection.Replace( " +", " ", eeFindReplaceRegExp | eeReplaceAll );
```

以下宏会在每个非空行的开头添加连字符：

```javascript
nLines = document.GetLines();
for( y = 1; y <= nLines; y++ ) {
	if( document.GetLine( y ) != "" ) {
		document.selection.SetActivePoint( eePosLogical, 1, y );
		document.selection.Text = "- ";
	}
}
```

## 学习如何编写宏

- 录制宏，然后在 **宏** 菜单上选择 [**编辑**](../../cmd/macros/macro_edit)，查看它是如何编写的。
- 本帮助中每个[命令](../../cmd/index)的页面都介绍了如何从宏中运行该命令。
- 请参阅[教程](../../macro/tutorial/index)和[宏参考](../../macro/index)。

## 如果宏有错误

EmEditor 会显示出错的行号。请更正该行，保存宏，然后再次运行。

## 另请参阅

- [运行宏文件](macro_run)
- [Mac 上的宏](../mac/mac_macros)
