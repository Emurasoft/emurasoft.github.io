# Editor\_GetAttr

指定した位置の構成と属性を取得します。このインライン関数を使うか、または [EE\_GET\_ATTR](../message/ee_get_attr) メッセージを直接送ることができます。

```cpp
BOOL Editor_GetAttr( HWND hwnd, ATTR_INFO* pAI );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pAI`

[ATTR\_INFO](../structure/attr_info) 構造体へポインターします。

## 戻り値

成功すると TRUEを、失敗すると FALSEを返します。

## バージョン

Version 9.00 以上で利用できます。
