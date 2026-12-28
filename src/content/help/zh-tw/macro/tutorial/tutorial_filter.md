# 篩選行 (教學)

[`Filter` 方法](../document/filter)與[篩選工具列](../../howto/search/search_filter)一樣，只顯示包含某個字串的行。

此巨集會顯示包含「error」的行，但不顯示包含「test」的行：

```javascript
document.Filter( "error", 0, 0 );
document.Filter( "test", 0, eeFindKeepPrevious | eeFindNegative );
```

第二行使用 `eeFindKeepPrevious`，因此第一個篩選不會被移除。

若要再次顯示所有行：

```javascript
document.Filter( "", 0, 0 );
```

## 將行複製到新文件

此巨集會將包含「error」的行寫入新文件。不需要使用篩選：

```javascript
n = document.selection.Find( "error", eeFindExtract | eeFindLineOnly );
alert( n );
```

## 刪除行

此巨集會刪除所有包含「error」的行，連同換行字元一起刪除：

```javascript
document.selection.Replace( "^.*error.*\\n", "", eeReplaceAll | eeFindReplaceRegExp );
```

若要一次使用許多條件，請參閱 [`Filters` 集合](../filters/index)。
