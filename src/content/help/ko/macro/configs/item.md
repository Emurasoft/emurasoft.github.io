# Item 속성 (Configs 컬렉션)

지정된 인덱스에 해당하는 구성의 [`Config` 개체](../config/index)를 검색합니다.

### \[JavaScript\]

```javascript
cfg = editor.Configs.Item( Index );
```

### \[VBScript\]

```vbscript
Set cfg = editor.Configs.Item( Index )
```

## 매개 변수

`Index`

구성의 인덱스를 1부터 시작하는 정수로 지정합니다. 구성 이름은 지정할 수 없습니다.

## 예시

### \[JavaScript\]

```javascript
alert( "Name for the first configuration: " + editor.Configs.Item(1).Name );
```

### \[VBScript\]

```vbscript
alert "Name for the first configuration: " & editor.Configs.Item(1).Name
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
