# EE\_CONVERT\_EX

文字変換を行います。このメッセージを直接送るか、または [Editor\_Convert インライン関数](../macro/editor_convert) を使うことができます。

```cpp
EE_CONVERT_EX
wParam = (WPARAM) (CONVERT_INFO*)pInfo;
lParam = 0;
```

## パラメーター

`pInfo`

[CONVERT\_INFO 構造体](../structure/convert_info) へのポインターを指定します。

## 戻り値

成功すると S\_OK を返します。何も変更されなかった場合は S\_FALSE を返します。それ以外の場合は、エラーの HRESULT 値を返します。`pInfo` が NULL の場合、またはその `cbSize` フィールドが正しくない場合は、E\_INVALIDARG を返します。

## バージョン

Version 22.1 以上で利用できます。
