# Configs 컬렉션

Configs 컬렉션은 [`Config` 개체](../config/index)의 컬렉션을 제공합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`Count`](count) | 구성의 수를 검색합니다. |
| [`Item`](item) | 지정된 인덱스에 해당하는 구성의 [`Config` 개체](../config/index)를 검색합니다. |

## 예시

### \[JavaScript\]

```javascript
cfgs = new Enumerator( editor.Configs );
for( ; !cfgs.atEnd(); cfgs.moveNext() ){
cfg = cfgs.item();
alert( cfg.Name );
}
```

### \[VBScript\]

```vbscript
For Each cfg In editor.Configs
alert cfg.Name
Next
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
count
item
```
