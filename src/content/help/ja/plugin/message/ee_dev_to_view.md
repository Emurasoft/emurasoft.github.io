# EE\_DEV\_TO\_VIEW

デバイス座標 (クライアント座標) を表示座標に変換します。このメッセージを直接送るか、または
[Editor\_DevToView インライン関数](../macro/editor_devtoview) を使うことができます。

```cpp
EE_DEV_TO_VIEW
wParam = (WPARAM) (POINT_PTR*) pptDev;
lParam = (LPARAM) (POINT_PTR*) pptView;
```

## パラメーター

`pptDev`

デバイス座標を指定した [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。

`pptView`

変換後の表示座標を受け取る [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。

## 戻り値

戻り値は利用されません。
