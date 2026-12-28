# WebBar 对象

此对象是 EmEditor 的网页浏览器。要使用此对象，请写 `WebBar`。V8 宏还可以使用 `onLoad` 函数和 `web` 对象读取网页的内容。请参阅[读取网页 (教程)](../tutorial/tutorial_webpage)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`scrollX`](scrollx) | 返回滚动条的水平位置。 |
| [`scrollY`](scrolly) | 返回滚动条的垂直位置。 |
| [`Visible`](visible) | 显示或隐藏网页浏览器。 |

## 方法

| 方法 | 说明 |
| --- | --- |
| [`Open`](open) | 打开指定 URL 的网站。 |
| [`scrollBy`](scrollby) | 按指定的相对量滚动窗口。 |
| [`scrollTo`](scrollto) | 将窗口滚动到指定的位置。 |
| [`SetFocus`](set_focus) | 将键盘焦点设置到网页浏览器。 |

## 示例

### \[JavaScript\]

```javascript
WebBar.Open( "https://www.emeditor.com/" );
WebBar.SetFocus();
```

### \[VBScript\]

```vbscript
WebBar.Open "https://www.emeditor.com/"
WebBar.SetFocus
```

## 版本

支持 EmEditor Professional 版 23.0 或之后的版本。

```{toctree}
:hidden:
:maxdepth: 1
scrollx
scrolly
visible
open
scrollby
scrollto
set_focus
```
