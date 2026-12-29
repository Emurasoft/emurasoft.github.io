# Editor\_InsertW

把一個 Unicode 字串插入到目前的游標位置處。取決於目前的屬性，這可能會覆寫已存在的字串。您能直接用該內嵌函式或明確地傳送
[EE\_INSERT\_STRINGW](../message/ee_insert_stringw)
訊息。

```cpp
void Editor_InsertW( HWND hwnd, LPCWSTR szString, bool bKeepDestReturnType = false );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`szString`

指定要插入的字串。

`bKeepDestReturnType`

指定保持目標換行方式 (僅 CR，僅 ?? 或 CR 以及 LF) 。當該參數被省略時，EmEditor 會保持在 szString 參數中指定的換行方式。

## 返回值

不使用返回值。

## 範例

以下範例會在游標位置插入今天的日期。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szDate[80];
	GetDateFormatEx( LOCALE_NAME_USER_DEFAULT, DATE_SHORTDATE, NULL, NULL, szDate, _countof( szDate ), NULL );
	Editor_InsertW( hwndView, szDate );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

bKeepDestReturnType 旗標在 EmEditor 7.00 或之後的版本上支援。
