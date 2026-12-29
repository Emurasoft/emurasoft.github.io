# CUSTOM\_BAR\_CLOSE\_INFO

EVENT\_CUSTOM\_BAR\_CLOSING および EVENT\_CUSTOM\_BAR\_CLOSED [イベント](../event/index)で使用します。

```cpp
typedef struct _CUSTOM_BAR_CLOSE_INFO {
	UINT nID;
	int iPos;
	DWORD dwFlags;
} CUSTOM_BAR_CLOSE_INFO;
```

## フィールド

`nID`

カスタム バー ID が格納されます。

`iPos`

閉じられる直前のカスタム バーの位置が格納されます。値は、下記の中のいずれかになります。

| 値 | 意味 |
| --- | --- |
| 0 | ウィンドウの左側 |
| 1 | ウィンドウの上部 |
| 2 | ウィンドウの右側 |
| 3 | ウィンドウの下部 |

`dwFlags`

カスタム バーが閉じられる原因が格納されます。値は、下記の中のいずれかになります。

| 値 | 意味 |
| --- | --- |
| 0 | ユーザーによって、または EE\_CUSTOM\_BAR\_CLOSE メッセージによって閉じられたことを示します。 |
| CLOSED\_FRAME\_WINDOW | フレーム ウィンドウが閉じられようとしていることを示します。 |
| CLOSED\_ANOTHER\_CUSTOM\_BAR | 同じ位置に複数のカスタム バーを開くことができるため、現在のバージョンではこの値は使用されません。 |

## バージョン

Version 6.00 以上で利用できます。
