    1. <SideBarDashboard /> : Переименовать в "Sidebar", уже внутри делать разную
логику для разных страниц. Пока что буду использовать <SideBarDashboard />.

    2. Сделал <WrapperBox />, см. src/styles/muiStyledGlobal, 
можно переиспользовать.

    3. Сделал <ContentWrapper />, см. src/styles/muiStyledGlobal, 
можно переиспользовать.

    4. <HeaderDashboard /> : Переименовать в "Header", уже внутри делать разную
логику для разных страниц. Пока что буду использовать <HeaderDashboard />.

    5. В разметке страниц теперь после <Header /> можно использовать компонент
<PageSubHeader {props}/>, можно переиспользовать. 

    6. Сделал компонент <HeaderFilterBtn {props}/>, можно переиспользовать.
Стиль iconWrapper предварительно(?) более не требуется, 
см. MUI Documentation -> <IconButton />

    7. Сделал компонент <HeaderAddBtn {props}/>, можно переиспользовать.
Стиль plusButton предварительно(?) более не требуется.

    8. Сделал компонент <DataTable />, можно переиспользовать.
Стиль table предварительно(?) более не требуется.

reverted to Header and SideBar with no errors: 473d7c8d4f85a113ff4770ae398ef25f4d7907bf

--------------------------------------------------------------------------------------------------------------
Структура веток для 3-ого спринта:


    SP3-number_of_task-type
     \         \        \ ____ {type of the task}  - feature( new ) / bugfix / refactor
      \         \
       \         \___ { name } - Brief_description_of_the_task (lower_case)
        \
         \___ main branch of 3 sprint
