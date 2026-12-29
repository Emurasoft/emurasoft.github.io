# Editor\_GetAttr

指定した位置の構成と属性を取得します。このインライン関数を使うか、または [EE\_GET\_ATTR](../message/ee_get_attr) メッセージを直接送ることができます。

```cpp
BOOL Editor_GetAttr( HWND hwnd, ATTR_INFO* pAI );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pAI`

[ATTR\_INFO](../structure/attr_info) 構造体へのポインターを指定します。

## 戻り値

成功すると TRUEを、失敗すると FALSEを返します。

## 例

次の例では、カーソルがコメントの中にあるかどうかを表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	ATTR_INFO ai = { 0 };
	ai.cbSize = sizeof( ai );
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &ai.ptLogical );
	ai.nFlags = AI_NEED_ALL;
	if( Editor_GetAttr( hwndView, &ai ) ){
		MessageBoxW( hwndView, ( ai.nAttr & ATTR_COMMENT ) ? L"This is a comment." : L"This is not a comment.", L"My Plug-in", MB_OK );
	}
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 9.00 以上で利用できます。
