# Editor\_DocGetLines

指定する文書の全体の行数を取得します。このインライン関数を使うか、または [EE\_GET\_LINES](../message/ee_get_lines) メッセージを直接送ることができます。

```cpp
UINT_PTR Editor_DocGetLines( HWND hwnd, int iDoc, int nLogical );
UINT_PTR Editor_DocGetLines( HWND hwnd, HEEDOC hDoc, int nLogical );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`iDoc`

操作対象のドキュメントのタブを、0 を基底とするインデックスで指定します。タブの分割ウィンドウに 2 つのドキュメントがある場合は、アクティブなドキュメントが操作対象になります。-1 を指定すると、現在アクティブなドキュメントが操作対象になります。

`hDoc`

対象となる文書へのハンドルを指定します。NULL を指定すると、現在アクティブな文書を対象とします。

`nLogical`

次のうちのいずれかを指定します。

| 定数 | 説明 |
| --- | --- |
| POS\_VIEW | 表示座標 |
| POS\_LOGICAL\_A | 論理座標 (2バイト文字を 2 と数えます) |
| POS\_LOGICAL\_W | 論理座標 (2バイト文字を 1 と数えます) |

## 戻り値

文書全体の行数を返します。最終行が改行コードで終わる場合、最終行も含まれます。空の場合は 1 を返します。

## 例

次の例では、開いているすべての文書の行数の合計を表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	UINT_PTR nTotal = 0;
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_REAL_DOC_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		HEEDOC hDoc = (HEEDOC)Editor_Info( hwndView, EI_INDEX_TO_DOC_REAL, i );
		nTotal += Editor_DocGetLines( hwndView, hDoc, POS_LOGICAL_W );
	}
	WCHAR sz[80];
	swprintf_s( sz, L"%d documents have %Iu lines.", nDocs, nTotal );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
