# EP\_DISABLE\_AUTO\_COMPLETE

括弧/引用符の自動補完機能を無効にするかどうかを尋ねます。この機能は、構成のプロパティの [\[強調(2)\] ページ](../../dlg/properties/highlight2/index) にある \[括弧/引用符の自動補完\] チェック ボックスによって定義されます。

```
EP_DISABLE_AUTO_COMPLETE
hwnd = hwndView;
wParam = 0;
lParam = 0;
```

## パラメーター

`hwndView`

EmEditor ビューのウィンドウ ハンドルが格納されています。

## 戻り値

自動補完機能を無効にする場合は TRUE を、有効のままにする場合は FALSE を返します。

[フレームワーク](../framework/index)を使用する場合は、このメッセージが届くと、クラスの関数 `DisableAutoComplete` が呼び出されます。

## 例

次の例では、拡張子が `txt` のファイルで、括弧と引用符の自動補完を無効にします。

```cpp
BOOL CMyFrame::DisableAutoComplete( HWND hwndView )
{
	WCHAR szPath[MAX_PATH] = { 0 };
	Editor_Info( hwndView, EI_GET_FILE_NAMEW, (LPARAM)szPath );
	const size_t cch = wcslen( szPath );
	return cch > 4 && _wcsicmp( szPath + cch - 4, L".txt" ) == 0;
}
```

## バージョン

Version 9.00 以上で利用できます。
