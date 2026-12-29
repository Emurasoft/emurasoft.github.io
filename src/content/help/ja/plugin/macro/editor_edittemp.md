# Editor\_EditTemp

新規文書として一時テキストを開きます。このインライン関数を使うか、または [EE\_EDIT\_TEMP](../message/ee_edit_temp) メッセージを直接送ることができます。

```cpp
UINT Editor_EditTemp( HWND hwnd, LPCWSTR pszTempText, LPCWSTR pszTitle, LPCWSTR pszIconPath, LPCWSTR pszConfig, UINT nEncoding, const POINT_PTR* pptInitialCaret = NULL, UINT nFlags = 0 );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウハンドルを指定します。

`pszTempText`

新規文書として開きたいメモリにある一時テキストを指定します。NULL は指定できません。空の文書を開くには、空の文字列 (`L""`) を指定してください。

`pszTitle`

新規文書のタイトルを指定します。NULL は指定できません。

`pszIconPath`

新規文書で使用するアイコンのパスとファイル名を指定します。アイコンがない場合は、空の文字列 (`L""`) を指定してください。NULL は指定できません。

`pszConfig`

新規文書が使用すべき構成の名前を指定します。NULL を指定した場合、または構成が存在しない場合は、新規ファイル用の構成が使用されます。

`nEncoding`

ファイルのエンコードを指定します。エンコードの定数は、[EmEditor マクロ リファレンス: エンコード定数](../../macro/const/const_encoding) にあります。0 を指定すると、新規ファイル用のエンコードが使用されます。

`pptInitialCaret`

初期カーソル位置を指定します。

`nFlags`

下記の中から一つを指定します。

| 値 | 説明 |
| --- | --- |
| TEMP\_INFO\_OPEN | 一時テキストを開きます。 |
| TEMP\_INFO\_NO\_ID | 一時テキストを開き、ID を設定しません。このフラグによって開かれた文書は、ユーザーが [ファイル] メニューの [名前を付けて保存] を選択することによりファイルに保存することができます。タイトルとアイコンは無視されます。Version 25.4.3 以上で利用できます。 |

## 戻り値

戻り値は新規文書の ID です。失敗した場合、または TEMP\_INFO\_NO\_ID を指定した場合は 0 を返します。

## 例

次の例では、プラグインの文字列を新しいタブで開きます。ユーザーが文書を保存しても、EmEditor はファイルに書き込まず、`EVENT_TEMP_SAVING` で文字列をプラグインに送ります。

```cpp
static std::wstring s_strNote = L"Type a note here, and save it.";

void CMyFrame::OnCommand( HWND hwndView )
{
	// 文書がまだ開いている場合は表示する。
	if( m_nTempID != 0 && Editor_ActivateTemp( hwndView, m_nTempID ) != 0 )  return;
	m_nTempID = Editor_EditTemp( hwndView, s_strNote.c_str(), L"My Note", L"", L"Text", CODEPAGE_UTF8 );
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( nEvent & EVENT_TEMP_SAVING ){
		TEMP_INFO* pInfo = (TEMP_INFO*)lParam;
		if( pInfo->nID == m_nTempID && !( pInfo->nFlags & TEMP_INFO_QUIT ) && pInfo->pszTempText != NULL ){
			s_strNote = pInfo->pszTempText;
			Editor_SetStatusW( hwndView, L"The note was saved." );
		}
	}
}
```

クラスに次の行を追加します。

```cpp
UINT m_nTempID = 0;
```

ID はウィンドウごとに異なるため、静的変数ではなく、クラスのメンバーにします。

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

EmEditor Professional Version 9.00 以上で利用できます。
