# Editor\_ShowTip

ツール チップの表示/非表示を切り替えます。このインライン関数を使うか、または [EE\_SHOW\_TIP](../message/ee_show_tip) メッセージを直接送ることができます。

```cpp
void Editor_ShowTip( HWND hwnd, TIP_INFO* pTipInfo );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pTipInfo`

[TIP\_INFO 構造体](../structure/tip_info) へのポインターを指定します。

## 戻り値

戻り値は利用されません。

## 例

次の例では、カーソル位置にツール チップを表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	TIP_INFO ti = { 0 };
	ti.cbSize = sizeof( ti );
	ti.pszTip = L"This is a tooltip.";
	ti.nFlags = SHOW_TIP_CURRENT_CARET;
	Editor_ShowTip( hwndView, &ti );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

EmEditor Professional Version 16.9 以上で利用できます。
