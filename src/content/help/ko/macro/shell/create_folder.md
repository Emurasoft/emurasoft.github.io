# CreateFolder 메서드 (Shell 개체)

폴더를 만듭니다.

### \[JavaScript\]

```javascript
shell.CreateFolder( strFolder );
```

### \[VBScript\]

```vbscript
shell.CreateFolder strFolder
```

## 매개 변수

`strFolder`

만들 폴더를 지정합니다.

## 참고

경로의 마지막 폴더만 만들어지므로 부모 폴더가 있어야 합니다. 폴더가 이미 있으면 오류가 발생합니다.

## 예시

### \[JavaScript\]

```javascript
shell.CreateFolder( "C:\\Test" );
```

### \[VBScript\]

```vbscript
shell.CreateFolder "C:\Test"
```

## 버전

EmEditor Professional 버전 22.1 이상에서 지원됩니다.
