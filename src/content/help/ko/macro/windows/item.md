# Item 속성 (Windows 컬렉션)

지정한 인덱스의 창에 대한 창 개체를 검색합니다.

### \[JavaScript\]

```javascript
wnd = shell.windows.Item( Index );
```

### \[VBScript\]

```vbscript
Set wnd = shell.windows.Item( Index )
```

## 매개 변수

`Index`

창의 인덱스를 1부터 시작하는 정수로 지정합니다.

## 예시

### \[JavaScript\]

```javascript
alert( "Name of the first window: " + shell.windows.Item(1).Caption );
```

### \[VBScript\]

```vbscript
alert "Name of the first window: " + shell.windows.Item(1).Caption
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
