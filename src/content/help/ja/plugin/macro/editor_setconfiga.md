# Editor\_SetConfigA

現在アクティブな文書の構成を、ANSI文字列で指定する名前の構成に変更します。このインライン関数を使うか、または
[EE\_SET\_CONFIGA メッセージ](../message/ee_set_configa) を直接送ることができます。

```cpp
BOOL Editor_SetConfigA( HWND hwnd, LPSTR szConfigName );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`szConfigName`

構成の名前を指定します。

## 戻り値

指定した構成が存在し、選択された場合は TRUE を返します。それ以外の場合は FALSE を返します。

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
