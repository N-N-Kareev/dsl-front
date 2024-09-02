import { Stack } from '@mui/material';
import { useEffect, useState } from 'react';
import {TypographyMontserrat500, TypographyMontserrat600} from '@/src/styles/muiStyledGlobal';
import { SimpleMUIButton } from '@/src/styles/muiButtonStyles';
import { CrossIcon } from '@/public/icons/Cross.icon';
import { Loading } from '../../Loading/Loading';
import { useSearchParams } from 'next/navigation';
import { useAppSelector } from '@/src/hooks/typedAsyncThunk';
import { DashboardWidget } from '@/src/store/slices/dashboard.slice';
import { ChartOutlinedIcon } from '@/public/icons/widgets/ChartOutlined.icon';
import UniversalTable from "@/src/components/AllTables/UniversalTable";

export const ModalWidgets = ({
                                 handleCloseModal, onSelect
                             }: {
    handleCloseModal: () => void;
    onSelect: (dashboard: DashboardWidget) => void
}) => {
    const [departmentId, setDepartmentId] = useState<string>('');
    const searchParams = useSearchParams();
    const { widgets } = useAppSelector((state) => state.dashboard);

  console.log('widgets', widgets)

    useEffect(() => {
        const department = searchParams.get('departmentId');
        if (department) {
            setDepartmentId(department);
        }
    }, [searchParams]);

    if (!departmentId) {
        return <Loading />;
    }

    const columns = [
        {
            id: 'name',
            label: 'Name',
            minWidth: 170,
            render: (value: any, row: any) => (
                <Stack
                    onClick={() => {
                        onSelect(row)
                        handleCloseModal()
                    }}
                    flexDirection={'row'}
                    sx={{ alignItems: 'center', gap: '12px', marginLeft: '25px', cursor: 'pointer', color: 'white' }}
                >
                    <ChartOutlinedIcon  />
                    <TypographyMontserrat500 sx={{ fontSize: '16px', width: '100%', color: '#4170FF' }} noWrap>
                        {value}
                    </TypographyMontserrat500>
                </Stack>
            ),
        },
    ];

    return (
        <Stack>
            <Stack
                flexDirection={'row'}
                sx={{ width: '100%', justifyContent: 'space-between', marginBottom: '25px' }}
            >
                <TypographyMontserrat600 fontSize={'16px'}>
                    {'List of Widget'}
                </TypographyMontserrat600>
                <SimpleMUIButton isicon verysmall onClick={handleCloseModal}>
                    <CrossIcon />
                </SimpleMUIButton>
            </Stack>
            <Stack flexDirection={'column'} sx={{ width: 'calc(100vw - 340px)' }}>
                <UniversalTable  columns={columns} rows={widgets || []} rowKey="id" sx={{}} />
            </Stack>
        </Stack>
    );
};
