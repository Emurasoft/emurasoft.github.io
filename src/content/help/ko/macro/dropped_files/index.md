# DroppedFiles 컬렉션

DroppedFiles 컬렉션은 프레임 창에 끌어서 놓은 파일의 이름 컬렉션을 제공합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`Count`](count) | 끌어서 놓은 파일의 수를 검색합니다. |
| [`Item`](item) | 지정된 인덱스에 해당하는 끌어서 놓은 파일의 파일 이름을 검색합니다. |

## 예시

### \[JavaScript\]

```javascript
files = new Enumerator( DroppedFiles );
for( ; !files.atEnd(); files.moveNext() ){
alert( files.item() );
}
```

### \[VBScript\]

```vbscript
For Each str In DroppedFiles
alert str
Next
```

## 버전

EmEditor Professional 버전 8.00 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
count
item
```
