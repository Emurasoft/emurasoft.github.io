# 筛选行 (教程)

[`Filter` 方法](../document/filter)与[筛选工具栏](../../howto/search/search_filter)一样，只显示包含某个字符串的行。

下面的宏显示包含 "error" 的行，但不显示包含 "test" 的行：

```javascript
document.Filter( "error", 0, 0 );
document.Filter( "test", 0, eeFindKeepPrevious | eeFindNegative );
```

第二行使用了 `eeFindKeepPrevious`，因此第一个筛选不会被取消。

要重新显示所有行：

```javascript
document.Filter( "", 0, 0 );
```

## 将行复制到新文档

下面的宏将包含 "error" 的行写入新文档，不需要使用筛选：

```javascript
n = document.selection.Find( "error", eeFindExtract | eeFindLineOnly );
alert( n );
```

## 删除行

下面的宏删除所有包含 "error" 的行，包括换行符：

```javascript
document.selection.Replace( "^.*error.*\\n", "", eeReplaceAll | eeFindReplaceRegExp );
```

要同时使用多个条件，请参阅 [`Filters` 集合](../filters/index)。
