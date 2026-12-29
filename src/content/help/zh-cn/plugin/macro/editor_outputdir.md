# Editor\_OutputDir

为输出栏设置当前目录。你能直接用该内联函数或明确地发送 [EE\_OUTPUT\_DIR](../message/ee_output_dir) 消息。

```cpp
BOOL Editor_OutputDir( HWND hwnd, LPCWSTR pszCurrDir );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pszCurrDir`

指定当前目录。该信息是必需的如果文本含有一个只能从当前目录上跳转的、可点击的相对路径。

## 返回值

不使用返回值。

## 示例

下面的示例将编译器的消息写入输出栏。由于文件名不带路径，因此需要设置当前目录，才能通过双击跳转到该文件。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_OutputDir( hwndView, L"C:\\Projects\\Hello" );
	Editor_OutputString( hwndView, L"main.cpp(12): error C2065: 'x': undeclared identifier\r\n", FLAG_OPEN_OUTPUT );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 7.00 或之后的版本。
