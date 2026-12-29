# TEMP\_INFO

[EE\_EDIT\_TEMP](../message/ee_edit_temp) メッセージ と [EVENT\_TEMP\_SAVING イベント](../event/index) で使用します。

```cpp
typedef struct _TEMP_INFO {
	size_t cbSize;
	LPCWSTR pszTempText;
	LPCWSTR pszTitle;
	LPCWSTR pszIconPath;
	LPCWSTR pszConfig;
	POINT_PTR ptInitialCaret;
	UINT nID;
	UINT nEncoding;
	UINT nFlags;
} TEMP_INFO;
```

## フィールド

`cbSize`

このデータ構造体のバイトのサイズ。 [EE\_EDIT\_TEMP](../message/ee_edit_temp) メッセージを送る前にこのメンバーを sizeof( TEMP\_INFO ) に設定します。

`pszTempText`

新規文書として開きたいメモリの一時テキストを指定します。

`pszTitle`

新規文書のタイトルを指定します。NULL は指定できません。

`pszIconPath`

新規文書で使用するアイコンのパスとファイル名を指定します。アイコンがない場合は、空の文字列 (`L""`) を指定してください。NULL は指定できません。

`pszConfig`

新規文書が使用すべき構成の名前を指定します。

`ptInitialCaret`

初期のカーソル位置を論理座標で指定します。カーソルを移動しない場合は、両方のメンバーに INT\_MIN を設定します。

`nID`

一時テキストをアクティブ化、保存、または閉じたいときの ID を指定します。

`nEncoding`

ファイルのエンコードを指定します。

`nFlags`

下記の中から一つを指定します。

| 値 | 説明 |
| --- | --- |
| TEMP\_INFO\_OPEN | nID が０ の場合、一時テキストを開きます。nID が 0 でない場合、存在する一時テキストをアクティブ化します。 |
| TEMP\_INFO\_CLOSE | nID に指定された一時テキストを閉じます。 |
| TEMP\_INFO\_SAVE | nID に指定された一時テキストが変更されている場合に保存します。 |
| TEMP\_INFO\_NO\_ID | 一時テキストを開き、ID を設定しません。このフラグによって開かれた文書は、ユーザーが [ファイル] メニューの [名前を付けて保存] を選択することによりファイルに保存することができます。タイトルとアイコンは無視されます。 |

[EVENT\_TEMP\_SAVING](../event/index) イベントでは、このフィールドは、テキストが保存される時は 0、閉じられるためにテキストが保存される時は TEMP\_INFO\_CLOSED、nID に指定された一時テキストが閉じられる時は TEMP\_INFO\_QUIT になります。TEMP\_INFO\_QUIT の場合、`pszTempText` は NULL です。 [EE\_EDIT\_TEMP](../message/ee_edit_temp) メッセージは TEMP\_INFO\_QUIT を無視します。

## バージョン

Version 9.00 以上で利用できます。
