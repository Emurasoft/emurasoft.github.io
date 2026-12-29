# Load 메서드 (Config 개체)

구성의 저장된 설정을 읽고, 저장하지 않은 변경 내용을 취소합니다.

### \[JavaScript\]

```javascript
object.Load( [ strName ] );
```

### \[VBScript\]

```vbscript
object.Load [ strName ]
```

## 매개 변수

`strName`

선택 사항입니다. 로드할 구성의 이름을 지정합니다. 지정하면 이 개체의 이름이 `strName`으로 바뀝니다. 생략하면 이름이 변경되지 않습니다.

## 예시

### \[JavaScript\]

다음 예시는 저장된 설정을 다시 읽어 저장하지 않은 변경 내용을 취소합니다.

```javascript
cfg = document.Config;
cfg.Indent.TabColumns = 2;
cfg.Load();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
