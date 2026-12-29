# Editor\_DocSetConfigW

把指定文件變更為一個用 Unicode 字串指定的組態。您能直接用該內嵌函式或明確地傳送 [EE\_SET\_CONFIGW](../message/ee_set_configw) 訊息。

```cpp
BOOL Editor_DocSetConfigW( HWND hwnd, int iDoc, LPWSTR szConfigName );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`iDoc`

指定目標文件的索引標籤的索引，從零開始。如果該索引標籤在分割視窗中有兩個文件，則以使用中的文件為目標文件。如果指定值為 -1，目前的使用中的文件會被設為目標文件。

`szConfigName`

用 Unicode 字串指定一個組態。

## 返回值

如果指定的組態存在並已被選取，返回值為 TRUE。否則，返回值為 FALSE。

## 範例

以下範例會將所有索引標籤的文件的組態變更為 Text。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szConfig[MAX_CONFIG_NAME] = L"Text";
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_TAB_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		Editor_DocSetConfigW( hwndView, i, szConfig );
	}
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 5.00 或之後的版本。
