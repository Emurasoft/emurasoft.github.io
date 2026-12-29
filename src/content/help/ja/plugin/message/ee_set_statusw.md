# EE\_SET\_STATUSW

ステータスメッセージにUnicode文字列を設定します。このメッセージを直接送るか、または [Editor\_SetStatusW インライン関数](../macro/editor_setstatusw) を使うことができます。

ステータス バーが非表示の場合は、何も起こりません。

```cpp
EE_SET_STATUSW
wParam = (WPARAM) (UINT) nFlags;
lParam = (LPARAM) (LPCWSTR) szStatus;
```

## パラメーター

`szStatus`

ステータスバーに表示するメッセージ文字列を指定します。

`nFlags`

STATUS\_FLAG\_NONE、STATUS\_FLAG\_MESSAGE、STATUS\_FLAG\_WARNING、STATUS\_FLAG\_ERROR のいずれかを指定します。STATUS\_FLAG\_ERASE\_SHORTLY と組み合わせることもできます。

| 値 | 説明 |
| --- | --- |
| STATUS\_FLAG\_NONE | メッセージを通常の色で表示します。Version 22.1.3 以上で利用できます。 |
| STATUS\_FLAG\_MESSAGE | メッセージを既定の強調色で表示します。Version 22.1.3 以上で利用できます。 |
| STATUS\_FLAG\_WARNING | メッセージを黄色の背景で表示します。Version 22.1.3 以上で利用できます。 |
| STATUS\_FLAG\_ERROR | メッセージを赤色の背景で表示します。Version 22.1.3 以上で利用できます。 |
| STATUS\_FLAG\_ERASE\_SHORTLY | メッセージを約 1 秒間表示して消去します。Version 22.1.3 以上で利用できます。 |

## 戻り値

戻り値は利用されません。
