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

このデータ構造体のバイトのサイズ。 [EE\_RUN\_MACRO](../message/ee_run_macro) メッセージを送る前にこのメンバーを sizeof( RUN\_MACRO\_INFO ) に設定します。

`pszMacroFile`

起動したいマクロ ファイルのパスとファイル名を指定します。

`pszText`

起動したいメモリのマクロ テキストを指定します。

`nFlags`

次の値のいずれかを指定します。

|     |     |
| --- | --- |
| RUN\_FILE | pszMacroFile パラメーターは有効です。 |
| RUN\_TEXT | pszText パラメーターは有効です。 |

次の値を組み合わせることができます。

|     |     |
| --- | --- |
| MACRO\_SYNC\_ONLY | マクロを同期実行します。 |

`nDefMacroLang`

次の値のいずれかを指定します。

|     |     |
| --- | --- |
| MACRO\_LANG\_JSCRIPT | マクロは JScript です。 |
| MACRO\_LANG\_V8 | マクロは V8 です。 |
| MACRO\_LANG\_VBSCRIPT | マクロは VBScript です。 |
| MACRO\_LANG\_UNKNOWN | マクロ言語は不明です。 |

`ptOrgPos`

マクロの既定位置を指定します。

`ptCodePos`

マクロのコード位置を指定します。

`ptErrorPos`

マクロのエラー位置を指定します。

`hstrResult`

出力。マクロが戻る出力の文字列へのハンドルを受信します。発信者は GlobalFree 機能を使用して、このハンドルをフリーにすることができます。

## バージョン

Version 9.00 以上で利用できます。
