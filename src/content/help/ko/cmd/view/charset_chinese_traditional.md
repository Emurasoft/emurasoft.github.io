# 중국어 번체 글꼴 명령 {{win}}
## 요약

텍스트를 중국어 번체 글꼴로 보여줍니다.

## 설명

글꼴 범주에서 중국어 번체 글꼴을 선택합니다. 각 글꼴 범주의 글꼴은 [**글꼴 사용자 정의** 대화 상자](../../dlg/properties/font/index)에서 설정할 수 있습니다. 글꼴 범주를 변경해도 파일을 여는 데 사용할 인코딩은 바뀌지 않습니다. 인코딩을 변경하여 파일을 다시 읽어 들이려면 [**다시 로드할 인코딩 목록** (여러 메뉴) 명령](../file/file_reload_defined)을 선택하십시오.

## 실행하는 방법

- 기본 메뉴: **보기** \> **글꼴 범주** \> **중국어 번체**
- [모든 명령](../tools/all_commands): **보기** \> **글꼴** \> **글꼴 범주** \> **중국어 번체**
- 도구 모음: ![중국어 번체 글꼴](../../images/fontpopup.webp) (화살표 부분) > **글꼴 범주** \> **중국어 번체**
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_CHARSET_CHINESE_TRADITIONAL (8709)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(8709);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 8709
```
