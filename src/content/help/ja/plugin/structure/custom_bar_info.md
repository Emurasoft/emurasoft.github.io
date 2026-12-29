# CUSTOM\_BAR\_INFO

[Editor\_CustomBarOpen インライン関数](../macro/editor_custombaropen) ( [EE\_CUSTOM\_BAR\_OPEN メッセージ](../message/ee_custom_bar_open)) で使用します。

```cpp
typedef struct _CUSTOM_BAR_INFO {
	size_t cbSize;
	HWND hwndCustomBar;
	HWND hwndClient;
	LPCWSTR pszTitle;
	int iPos;
} CUSTOM_BAR_INFO;
```

## フィールド

`cbSize`

\[入力\] sizeof( CUSTOM\_BAR\_INFO ) を指定します。

`hwndCustomBar`

\[出力\] EE\_CUSTOM\_BAR\_OPEN メッセージが成功すると、カスタム バー ウィンドウへのハンドルが格納されます。同じクライアント ウィンドウのカスタム バーが既に開いている場合は、格納されません。

`hwndClient`

\[入力\] クライアント ウィンドウへのハンドルを指定します。

`pszTitle`

\[入力\] カスタム バーのタイトル文字列を指定します。

`iPos`

\[入力\] カスタム バーの初期状態の位置を下記の中から選択して指定します。

| 値 | 意味 |
| --- | --- |
| CUSTOM\_BAR\_LEFT (0) | ウィンドウの左側 |
| CUSTOM\_BAR\_TOP (1) | ウィンドウの上部 |
| CUSTOM\_BAR\_RIGHT (2) | ウィンドウの右側 |
| CUSTOM\_BAR\_BOTTOM (3) | ウィンドウの下部 |

## バージョン

Version 6.00 以上で利用できます。
