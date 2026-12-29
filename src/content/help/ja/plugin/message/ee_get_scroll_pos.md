# EE\_GET\_SCROLL\_POS

スクロールバーの位置を取得します。このメッセージを直接送るか、または [Editor\_GetScrollPos インライン関数](../macro/editor_getscrollpos) を使うことができます。

```cpp
EE_GET_SCROLL_POS
wParam = 0;
lParam = (LPARAM) (POINT_PTR*) pptPos;
```

## パラメーター

`pptPos`

スクロールバー位置を格納するための [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。`y` は下にスクロールした表示行の数、`x` は右にスクロールした桁数です。どちらも 0 から始まります。ヘディング行が一番上に固定されている場合、スクロールする最初の表示行を求めるには、`y` にヘディング行の数を加えてください。

## 戻り値

戻り値は利用されません。
