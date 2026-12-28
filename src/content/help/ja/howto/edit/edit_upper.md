# 大文字と小文字を変換するには

1. 文字列を選択します。
2. \[変換\] メニューで、次のいずれかのコマンドを選択します。

| コマンド | Windows | Mac | 例 |
| --- | --- | --- | --- |
| [\[大文字に変換\]](../../cmd/convert/make_upper) | **Ctrl+Shift+U** | **⇧⌘U** | NEW YORK CITY |
| [\[小文字に変換\]](../../cmd/convert/make_lower) | **Ctrl+U** | **⌘U** | new york city |
| [\[単語の最初の文字を大文字に変換\]](../../cmd/convert/capitalize) | | | New York City |

## 一部の単語だけを変換するには

正規表現を使って[置換](../search/search_replace)します。\[置換後の文字列\] では、`\U` 以降が大文字に、`\L` 以降が小文字になります。[正規表現による検索例](../search/search_reg_exp_ex)を参照してください。

## 関連項目

- [全角文字と半角文字を変換するには](edit_width)
