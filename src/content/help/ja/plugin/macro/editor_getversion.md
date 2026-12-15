# Editor\_GetVersion

バージョン番号を返します。このインライン関数を使うか、または [EE\_GET\_VERSION メッセージ](../message/ee_get_version) を直接送ることができます。

```cpp
UINT Editor_GetVersion( HWND hwnd );
UINT Editor_GetVersionEx( HWND hwnd, UINT* pnProductType );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pnProductType`

製品タイプを取得する UINT 変数へのポインターを指定します。次のうちいずれかの値になります。

| 値 | 説明 |
| --- | --- |
| VERSION\_PRO | EmEditor Professional |
| VERSION\_FREE | EmEditor Free |

## 戻り値

バージョン番号を、メジャー × 10000 + マイナー × 1000 + リビジョンの値で返します。例えば、バージョン番号が 25.1.907 の場合、返り値は 251907 になります。
