# 多種語言的文字 (教學)

EmEditor 可以使用多種語言顯示功能表，外掛程式也可以做到。文字放在小型的 DLL 檔案中，每種語言一個檔案。 {{win}}

## 資料夾

EmEditor 使用語言的編號作為資料夾的名稱，例如英文是 1033，日文是 1041：

```
MyPlugin.dll
mui\1033\MyPlugin_loc.dll
mui\1041\MyPlugin_loc.dll
```

檔案的名稱必須是外掛程式的名稱加上 `_loc.dll`。如果沒有 EmEditor 所用語言的資料夾，框架會使用英文。

## 資源 DLL

請為每種語言建立一個專案，其中只包含具有文字和對話方塊的資源檔。將 **連結器 > 進階 > 無進入點** 設為 **是 (/NOENTRY)**。所有語言都必須使用相同的編號，因此請在所有專案中使用同一個 `resource.h`。圖片則留在外掛程式本身。

## 外掛程式

請變更類別中的這個常數：

```cpp
		_USE_LOC_DLL = LOC_USE_LOC_DLL,
```

使用 `EEGetLocaleInstanceHandle` 函式讀取文字：

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[200];
	LoadStringW( EEGetLocaleInstanceHandle(), IDS_HELLO, sz, _countof( sz ) );
	Editor_InsertW( hwndView, sz );
}
```

如同[屬性的對話方塊 (教學)](dialog)，對話方塊也請使用相同的控制代碼。名稱、功能表文字和工具提示會自動從該語言的 DLL 讀取。請將 `_IDS_NAME` 和 `_IDS_VER` 的字串也保留在外掛程式本身中：外掛程式關閉時，**自訂外掛程式** 對話方塊會從外掛程式讀取這些字串。此處 `_IDS_STATUS` 的字串最多只能有 79 個字元，包括兩個部分和 `\n`。其餘部分會被截斷。

## 使用者變更語言時

EmEditor 會傳送包含 `UI_CHANGED_LANGUAGE` 的 `EVENT_UI_CHANGED`。框架會先載入新的 DLL，然後才呼叫您的 `OnEvents`。如果自訂列已開啟，請在該處變更其文字。

## 另請參閱

- [名稱、圖示和功能表文字 (教學)](appearance)
- [事件](../event/index)
- [自訂語言命令](../../cmd/tools/customize_lang)
