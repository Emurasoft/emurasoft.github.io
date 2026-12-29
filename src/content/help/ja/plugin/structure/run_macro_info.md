# RUN\_MACRO\_INFO

[EE\_RUN\_MACRO](../message/ee_run_macro) メッセージで使用します。

```cpp
typedef struct _RUN_MACRO_INFO {
	size_t cbSize;
	LPCWSTR pszMacroFile;
	LPCWSTR pszText;
	UINT nFlags;
	int nDefMacroLang;
	POINT_PTR ptOrgPos;
	POINT_PTR ptCodePos;
	POINT_PTR ptErrorPos;
	HGLOBAL hstrResult;
} RUN_MACRO_INFO;
```

## フィールド

`cbSize`

このデータ構造体のサイズ (バイト単位)。 [EE\_RUN\_MACRO](../message/ee_run_macro) メッセージを送る前にこのメンバーを sizeof( RUN\_MACRO\_INFO ) に設定します。

`pszMacroFile`

起動したいマクロ ファイルのパスとファイル名を指定します。

`pszText`

起動したいマクロのテキスト (メモリ上の文字列) を指定します。

`nFlags`

次の値のいずれかを指定します。

| 値 | 説明 |
| --- | --- |
| RUN\_FILE | pszMacroFile パラメーターは有効です。 |
| RUN\_TEXT | pszText パラメーターは有効です。 |

次の値を組み合わせることができます。

| 値 | 説明 |
| --- | --- |
| MACRO\_SYNC\_ONLY | マクロを同期実行します。Version 22.2 以上で利用できます。 |

`nDefMacroLang`

次の値のいずれかを指定します。

| 値 | 説明 |
| --- | --- |
| MACRO\_LANG\_JSCRIPT | マクロは JScript です。 |
| MACRO\_LANG\_V8 | マクロは V8 です。Version 22.1 以上で利用できます。 |
| MACRO\_LANG\_VBSCRIPT | マクロは VBScript です。 |
| MACRO\_LANG\_UNKNOWN | マクロ言語は不明です。 |

`ptOrgPos`

マクロが `Interface` オブジェクトの `x` プロパティと `y` プロパティで読み取る位置を、0 を基底として指定します。マクロが取得する値は 1 を基底とします。必要がない場合は { 0, 0 } を指定します。

`ptCodePos`

文書の中でのマクロのテキストの位置を、0 を基底として指定します。EmEditor は、この位置をエラーの位置に加えます。テキストが文書の一部でない場合は { 0, 0 } を指定します。

`ptErrorPos`

出力。戻り値が S\_EDIT\_TEMP の場合、エラーの 0 を基底とする位置を受け取ります。それ以外の場合は変更されません。

`hstrResult`

出力。マクロが返す出力文字列へのハンドルを受け取ります。呼び出し側は、GlobalFree 関数を使用してこのハンドルを解放する必要があります。

## バージョン

Version 9.00 以上で利用できます。
