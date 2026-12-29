# Sharing a Plug-in (Tutorial)

A plug-in is one DLL file, so it is easy to give it to other people. {{win}}

## Before You Share It

1. Build the release version for x64. See [Building and Debugging (Tutorial)](build_debug).
2. Test it on a computer without Visual Studio, or in a new user account.
3. Test it with a large file, with several tabs, and with several windows.
4. Test it with a dark theme if it has a window.
5. Increase the version number (`_IDS_VER`).

The user needs EmEditor Professional, because EmEditor Free does not load plug-ins.

## Installation

The user copies the DLL to a folder and adds it with [**Customize Plug-ins**](../../cmd/tools/customize_plug_ins). [To Install Plug-ins](../../howto/plugin/plugin_install) describes the steps. EmEditor does not copy the file, so it must stay in that folder.

If you want to install the plug-in with your own installer, close EmEditor first, because it keeps the DLL open.

## Signature

If you have a code signing certificate, sign the DLL. Windows and antivirus programs trust signed files more.

## Versions of EmEditor

New functions do not work in older versions of EmEditor. Many reference pages have a "Version" section with the first version. Check the version if you use a new function:

The following example displays the version of EmEditor, and checks whether it is 26.5 or later.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT nVersion = Editor_GetVersion( hwndView );   // 265003 for Version 26.5.3
	WCHAR sz[80];
	swprintf_s( sz, L"%u: %s", nVersion, nVersion >= 265000 ? L"supported" : L"not supported" );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

[New Functions by Version](../versions) lists the functions by version.

## See Also

- [Building and Debugging (Tutorial)](build_debug)
- [Texts in Several Languages (Tutorial)](localized)
- [Sample Plug-ins](../samples)
- [Building from the Command Line (Tutorial)](command_line)
