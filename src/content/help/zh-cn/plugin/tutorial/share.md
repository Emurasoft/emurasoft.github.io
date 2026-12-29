# 共享插件 (教程)

插件只有一个 DLL 文件，因此很容易提供给其他人。 {{win}}

## 共享之前

1. 生成 x64 的发布版本。请参阅[生成和调试 (教程)](build_debug)。
2. 在没有安装 Visual Studio 的电脑上或新的用户账户中进行测试。
3. 用大文件、多个标签页和多个窗口进行测试。
4. 如果插件有窗口，请用深色主题进行测试。
5. 增加版本号 (`_IDS_VER`)。

用户需要使用 EmEditor Professional，因为 EmEditor Free 不会加载插件。

## 安装

用户将 DLL 复制到一个文件夹，然后用 [**自定义插件**](../../cmd/tools/customize_plug_ins) 添加它。有关步骤，请参阅[安装插件](../../howto/plugin/plugin_install)。EmEditor 不会复制该文件，因此它必须保留在该文件夹中。

如果要用你自己的安装程序来安装插件，请先关闭 EmEditor，因为它会一直打开该 DLL。

## 签名

如果你有代码签名证书，请对 DLL 进行签名。Windows 和防病毒程序更信任已签名的文件。

## EmEditor 的版本

新函数在旧版本的 EmEditor 中不起作用。许多参考页面的“支持版本”部分列出了最早支持该函数的版本。如果使用新函数，请检查版本：

下面的示例显示 EmEditor 的版本，并检查其是否为 26.5 或更高版本。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT nVersion = Editor_GetVersion( hwndView );   // 版本 26.5.3 为 265003
	WCHAR sz[80];
	swprintf_s( sz, L"%u: %s", nVersion, nVersion >= 265000 ? L"supported" : L"not supported" );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

[各版本的新函数](../versions)按版本列出了各个函数。

## 另请参阅

- [生成和调试 (教程)](build_debug)
- [多种语言的文本 (教程)](localized)
- [示例插件](../samples)
- [从命令行生成 (教程)](command_line)
