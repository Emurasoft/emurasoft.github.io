# Editor\_OverwriteW

把一個 Unicode 字串插入到目前的游標位置處。這會覆寫已存在的字串。您能直接用該內嵌函式或明確地傳送
[EE\_INSERT\_STRINGW](../message/ee_insert_stringw)
訊息。

會覆寫游標之後與字串相同數目的字元，最多到行尾為止。如果選取了文字，會先刪除選取範圍，然後覆寫其後的字元。垂直選取和多重選取只會被取代。

```cpp
void Editor_OverwriteW( HWND hwnd, LPCWSTR szString, bool bKeepDestReturnType = false );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`szString`

指定要插入的字串。

`bKeepDestReturnType`

指定保持目標換行方式 (僅 CR，僅 LF，或 CR 和 LF) 。當該參數被省略時，EmEditor 會保持在 szString 參數中指定的換行方式。

## 返回值

不使用返回值。

## 範例

以下範例會以 `[x]` 覆寫游標位置的字元。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_OverwriteW( hwndView, L"[x]" );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

bKeepDestReturnType 旗標支援 EmEditor 7.00 或之後的版本。
