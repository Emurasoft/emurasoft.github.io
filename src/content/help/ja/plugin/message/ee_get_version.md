# EE\_GET\_VERSION

バージョン番号を返します。このメッセージを直接送るか、または [Editor\_GetVersion インライン関数](../macro/editor_getversion) を使うことができます。

```cpp
EE_GET_VERSION
wParam = pnProductType;
lParam = 0;
```

## パラメーター

`pnProductType`

製品タイプを取得する int 変数へのポインターを指定します。次のうちいずれかの値になります。

|     |     |
| --- | --- |
| VERSION\_PRO | EmEditor Professional |
| VERSION\_FREE | EmEditor Free |

## 戻り値

バージョン番号を、メジャー × 10000 + マイナー × 1000 + リビジョンの値で返します。例えば、バージョン番号が 25.1.907 の場合、返り値は 251907 になります。
