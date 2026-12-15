# DeleteFolder 메서드 (Shell 개체)

지정한 하나 이상의 폴더와 그 내용을 삭제합니다. 지정한 폴더는 비어 있지 않아도 삭제됩니다.

### \[JavaScript\]

```javascript
shell.DeleteFolder( strFolder );
```

### \[VBScript\]

```vbscript
shell.DeleteFolder strFolder
```

## 매개 변수

`strFolder`

삭제할 폴더의 이름입니다. 경로의 마지막 구성 요소에 와일드카드 문자를 포함할 수 있습니다.

## 참고

삭제한 항목은 휴지통으로 이동되지 않습니다. 삭제에 실패하면 오류가 발생합니다.

## 예시

### \[JavaScript\]

```javascript
shell.DeleteFolder( "C:\\Test\\folder" );
```

### \[VBScript\]

```vbscript
shell.DeleteFolder "C:\Test\folder"
```

## 버전

EmEditor Professional 버전 22.1 이상에서 지원됩니다.
