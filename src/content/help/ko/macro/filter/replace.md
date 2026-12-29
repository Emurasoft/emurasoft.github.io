# Replace 속성 (Filter 개체)

찾은 문자열을 대신할 문자열을 지정합니다. [`BatchReplace`](../selection/batch_replace) 및 [`BatchReplaceInFiles`](../editor/editor_batchreplaceinfiles) 메서드에서 사용합니다.

### \[JavaScript\]

```javascript
s = item.Replace;
item.Replace = s;
```

### \[VBScript\]

```vbscript
s = item.Replace
item.Replace = s
```

## 예시

### \[JavaScript\]

다음 예시는 단어를 두 쌍 준비하고, 두 번째 쌍을 표시한 다음, 문서에서 모두 바꿉니다.

```javascript
fs = document.filters;
fs.Clear();
fs.AddReplace( "apple", "orange" );
fs.AddReplace( "banana", "melon" );
alert( fs.Item( 2 ).Value + " -> " + fs.Item( 2 ).Replace );
document.selection.BatchReplace( fs, eeReplaceAll );
```

## 버전

EmEditor Professional 버전 19.9 이상에서 지원됩니다.
