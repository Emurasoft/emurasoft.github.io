# Editor\_GetScrollPos

スクロールバーの位置を取得します。このインライン関数を使うか、または [EE\_GET\_SCROLL\_POS](../message/ee_get_scroll_pos) メッセージを直接送ることができます。

```cpp
void Editor_GetScrollPos( HWND hwnd, POINT_PTR* pptPos );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pptPos`

スクロールバー位置を格納するための [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。

## 戻り値

戻り値は利用されません。
