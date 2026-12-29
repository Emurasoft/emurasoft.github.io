# Save 메서드 (Config 개체)

구성의 변경 내용을 저장합니다.

### \[JavaScript\]

```javascript
object.Save( [ strName ] );
```

### \[VBScript\]

```vbscript
object.Save [ strName ]
```

## 매개 변수

`strName`

선택 사항입니다. 저장할 구성의 이름을 지정합니다. 생략하면 이름이 변경되지 않습니다.

## 참고

이 메서드를 호출하지 않으면 매크로가 종료될 때 변경 내용이 사라집니다. `document.Config`는 매번 저장된 설정을 읽으므로 `cfg = document.Config;`와 같이 개체를 변수에 넣어 두십시오.

## 예시

### \[JavaScript\]

다음 예시는 현재 구성에서 탭을 표시하도록 설정하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Mark.ShowTabs = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
