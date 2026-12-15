# FastView 속성 (Document 개체)

문서가 빠른 보기 모드인지 여부를 검색하거나 설정합니다.

### \[JavaScript\]

```javascript
bFastView = document.FastView;
document.FastView = bFastView;
```

### \[VBScript\]

```vbscript
bFastView = document.FastView
document.FastView = bFastView
```

## 참고

**빠른 보기** 명령과 마찬가지로, 이 속성을 `true`로 설정하면 문서를 빠른 보기 모드로 다시 열고 `false`로 설정하면 일반 모드로 다시 엽니다. 문서가 이미 지정한 모드이면 아무 일도 일어나지 않습니다.

이 속성은 활성 문서에 대해서만 설정할 수 있습니다. 문서가 제목 없음인 경우처럼 문서를 지정한 모드로 전환할 수 없으면 이 속성의 설정이 실패합니다.

문서가 빠른 보기 모드로 열리는 동안 해당 문서에 대한 이후의 매크로 호출은 EmEditor가 문서 읽기를 마칠 때까지 기다립니다.

빠른 보기 모드에서 사용할 수 있는 기능은 [빠른 보기 모드에서 매우 큰 파일을 열고 편집하려면](../../howto/file/file_fast_view)을 참조하십시오.

## 예시

### \[JavaScript\]

```javascript
if( document.FastView )  alert( "The document is in Fast View mode." );
else  alert( "The document is not in Fast View mode." );
document.FastView = true;
```

### \[VBScript\]

```vbscript
If document.FastView Then
alert( "The document is in Fast View mode." )
Else
alert( "The document is not in Fast View mode." )
End If
document.FastView = True
```

## 버전

EmEditor Professional 버전 26.3 이상에서 지원됩니다.
