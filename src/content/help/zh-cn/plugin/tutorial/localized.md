# 多种语言的文本 (教程)

EmEditor 可以用多种语言显示菜单，插件也可以做到这一点。文本保存在小型 DLL 文件中，每种语言一个文件。 {{win}}

## 文件夹

EmEditor 使用语言的编号作为文件夹的名称，例如 1033 表示英语，1041 表示日语：

```
MyPlugin.dll
mui\1033\MyPlugin_loc.dll
mui\1041\MyPlugin_loc.dll
```

文件的名称必须是插件的名称加上 `_loc.dll`。如果没有与 EmEditor 的语言对应的文件夹，框架会使用英语。

## 资源 DLL

请为每种语言创建一个项目，其中只包含带有文本和对话框的资源文件。将 **链接器 > 高级 > 无入口点** 设置为 **是 (/NOENTRY)**。所有语言必须使用相同的编号，因此请在所有项目中使用同一个 `resource.h`。图片仍保留在插件本身中。

## 插件

更改类中的以下常数：

```cpp
		_USE_LOC_DLL = LOC_USE_LOC_DLL,
```

使用函数 `EEGetLocaleInstanceHandle` 读取文本：

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[200];
	LoadStringW( EEGetLocaleInstanceHandle(), IDS_HELLO, sz, _countof( sz ) );
	Editor_InsertW( hwndView, sz );
}
```

对话框也使用同一个句柄，如[属性对话框 (教程)](dialog)所示。名称、菜单文本和工具提示会自动从相应语言的 DLL 中读取。请在插件本身中也保留 `_IDS_NAME` 和 `_IDS_VER` 的字符串：插件关闭时，**自定义插件** 对话框会从插件中读取它们。此处 `_IDS_STATUS` 的字符串最多可以有 79 个字符，包括两个部分和 `\n`。其余部分会被截断。

## 用户更改语言时

EmEditor 会发送带有 `UI_CHANGED_LANGUAGE` 的 `EVENT_UI_CHANGED`。框架会先加载新的 DLL，然后再调用你的 `OnEvents`。如果分栏已打开，请在其中更改分栏的文本。

## 另请参阅

- [名称、图标和菜单文本 (教程)](appearance)
- [事件](../event/index)
- [自定义语言命令](../../cmd/tools/customize_lang)
