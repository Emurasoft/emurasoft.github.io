# Editor\_RotateClip

クリップボード履歴にある現在の位置を回転します。このインライン関数を使うか、または [EE\_CLIP\_HISTORY](../message/ee_clip_history) メッセージを直接送ることができます。

```cpp
UINT Editor_RotateClip( HWND hwnd, int iDirection );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`iDirection`

回転の方向を指定します。正の値の場合、最初の (最も新しい) 項目がクリップボード履歴の末尾に移動します。負の値の場合、最後の項目が先頭に移動します。0 の場合、クリップボード履歴は変更されません。

## 戻り値

成功すると 1 を返します。クリップボード履歴が空の場合、または `iDirection` が 0 の場合は -1 を返します。

## バージョン

Version 9.00 以上で利用できます。
