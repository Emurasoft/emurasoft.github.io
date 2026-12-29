# EP\_DISABLE\_AUTO\_COMPLETE

查询是否应该停用括号/引号自动完成功能。这个功能由配置属性中 [**高亮 (2)** 页面](../../dlg/properties/highlight2/index) 上的 **自动完成括号/引号** 复选框定义。

```
EP_DISABLE_AUTO_COMPLETE
hwnd = hwndView;
wParam = 0;
lParam = 0;
```

## 参数

`hwndView`

EmEditor 视图的窗口句柄。

## 返回值

如果应该停用自动完成功能，您必须返回 TRUE；如果允许使用自动完成功能，则必须返回 FALSE。

如果使用[框架](../framework/index)，收到此消息时会调用类中的函数 `DisableAutoComplete`。

## 示例

下面的示例在扩展名为 `txt` 的文件中关闭括号和引号的自动完成。

```cpp
BOOL CMyFrame::DisableAutoComplete( HWND hwndView )
{
	WCHAR szPath[MAX_PATH] = { 0 };
	Editor_Info( hwndView, EI_GET_FILE_NAMEW, (LPARAM)szPath );
	const size_t cch = wcslen( szPath );
	return cch > 4 && _wcsicmp( szPath + cch - 4, L".txt" ) == 0;
}
```

## 支持版本

支持 EmEditor 9.00 或之后的版本。
