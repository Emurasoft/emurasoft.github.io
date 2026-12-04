# EE\_GET\_PAGE\_SIZE

1ページのサイズを取得します。このメッセージを直接送るか、または [Editor\_GetPageSize インライン関数](../macro/editor_getpagesize) を使うことができます。

```cpp
EE_GET_PAGE_SIZE
wParam = 0;
lParam = (LPARAM) (SIZE_PTR*) psizePage;
```

## パラメーター

_psizePage_

1ページに表示できる行数と桁数を表す [SIZE\_PTR 構造体](../structure/size_ptr) へのポインターを指定します。

## 戻り値

戻り値は利用されません。
