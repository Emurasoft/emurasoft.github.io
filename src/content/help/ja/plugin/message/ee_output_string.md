# EE\_OUTPUT\_STRING

アウトプット バーに文字列を追加します。このメッセージを直接送るか、または
[Editor\_OutputString インライン関数](../macro/editor_outputstring) を使うことができます。

```cpp
EE_OUTPUT_STRING
wParam = nFlags;
lParam = (LPARAM) (LPCWSTR) szString;
```

## パラメーター

`nFlags`

次の値の組み合わせを指定します。

| 値 | 説明 |
| --- | --- |
| FLAG\_OPEN\_OUTPUT | アウトプット バーを開きます。 |
| FLAG\_CLOSE\_OUTPUT | アウトプット バーを閉じます。 |
| FLAG\_FOCUS\_OUTPUT | アウトプット バーにキーボード フォーカスを設定します。 |
| FLAG\_CLEAR\_OUTPUT | アウトプット バーの中身をクリアします。 |
| FLAG\_GREP\_OUTPUT | アウトプット バーの中身をファイルから検索の結果として扱います。行をダブルクリックするとそのファイルと行にジャンプします。アウトプット バーがまだ一度も開かれていない場合は、行も折り返されなくなります。この設定は、アウトプット バーをクリアするとリセットされます。 |

`szString`

追加する文字列を指定します。アウトプット バーを開く、閉じる、またはクリアするだけの場合、このパラメーターは NULL にすることができます。

## 戻り値

成功すると 0 以外を返します。失敗すると 0 を返します。

## バージョン

EmEditor Version 7.00 以上で利用できます。
