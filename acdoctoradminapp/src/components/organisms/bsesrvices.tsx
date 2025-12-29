import {
  Box,
  Button,
  CardContent,
  CardHeader,
  Chip,
  Divider,
  Stack,
  Typography,
} from '@mui/material';
import { capitalizeWords } from '../../utils/helper';

interface AcList {
  services: string[];
  acList: Record<string, number | string>;
}

interface CopperPiping {
  comments: string;
  quantity: string;
  place: string;
}

interface Amc {
  comments: string;
  quantity: string;
  place: string;
}

interface OtherService {
  service: string;
  problem: string;
  comments: string;
}
export const ViewBookedServices = ({
  basicService,
  commercialAcService,
  copperpipingService,
  amcservice,
  otherService,
  readonly = true, // <<<< ADD THIS
  onEditService, // (category: string, categoryKey?: string) => void;
}: {
  basicService: Record<string, Record<string, number>> | null;
  commercialAcService: AcList | null;
  copperpipingService: CopperPiping | null;
  amcservice: Amc | null;
  otherService: OtherService | null;
  readonly?: boolean;
  onEditService?: (category: string, categoryKey?: string) => void;
}) => {
  console.log('commercialAcService', commercialAcService);

  return (
    <Box
      sx={{ backgroundColor: 'transparent', color: '#fff', borderRadius: 2 }}
    >
      <CardHeader
        title={<Typography variant="h6">Service Detail</Typography>}
      />
      <Divider sx={{ borderColor: '#565656' }} />
      <CardContent>
        {/* BASIC SERVICES */}
        {basicService &&
          Object.entries(basicService).map(([category, services]) => (
            <ServiceRow
              key={category}
              label={capitalizeWords(category.replace('_', ' '))}
              items={Object.entries(services).map(([type, quantity]) => ({
                label: `${capitalizeWords(type)}`,
                value: quantity,
              }))}
              readonly={readonly}
              onEdit={
                onEditService
                  ? () => onEditService('basic', category)
                  : undefined
              }
              showDivider={false}
            />
          ))}
        {/* COMMERCIAL AC */}
        {commercialAcService && (
          <ServiceRow
            label="Commercial AC"
            items={Object.entries(commercialAcService.acList).map(
              ([type, qty]) => ({
                label: `${capitalizeWords(type)} `,
                value: qty,
              })
            )}
            chips={commercialAcService.services}
            readonly={readonly}
            onEdit={
              onEditService ? () => onEditService('commercial') : undefined
            }
            showDivider={false}
          />
        )}
        {/* COPPER PIPING */}
        {copperpipingService && (
          <ServiceRow
            label="Copper Piping"
            items={[
              { label: capitalizeWords(copperpipingService.place) },
              {
                label: 'Quantity',
                value:
                  copperpipingService.quantity &&
                  copperpipingService.quantity.trim().length > 0
                    ? copperpipingService.quantity
                    : 'N/A',
              },
            ]}
            comment={copperpipingService.comments}
            readonly={readonly}
            onEdit={
              onEditService ? () => onEditService('copperpiping') : undefined
            }
            showDivider={false}
          />
        )}
        {/* AMC */}
        {amcservice && (
          <ServiceRow
            label="AMC"
            items={[
              { label: capitalizeWords(amcservice.place) },
              { label: 'Quantity', value: amcservice.quantity },
            ]}
            comment={amcservice.comments}
            readonly={readonly}
            onEdit={onEditService ? () => onEditService('amc') : undefined}
            showDivider={false}
          />
        )}
        {/* OTHER SERVICE */}
        {otherService && (
          <ServiceRow
            label="Other"
            items={[{ label: 'Problem', value: otherService.problem }]}
            comment={otherService.comments}
            readonly={readonly}
            onEdit={onEditService ? () => onEditService('other') : undefined}
            showDivider={false}
          />
        )}
      </CardContent>
    </Box>
  );
};

interface ServiceRowProps {
  label: string;
  items: { label: string; value?: string | number }[];
  chips?: string[];
  comment?: string;
  showDivider?: boolean;
  readonly?: boolean;
  onEdit?: () => void;
}

export const ServiceRow: React.FC<ServiceRowProps> = ({
  label,
  items,
  chips,
  comment,
  showDivider = false,
  readonly = true,
  onEdit,
}) => {
  console.log('READONLY', readonly);
  return (
    <Box
      sx={{
        backgroundColor: readonly ? '#222' : '#1c1c1c',
        borderRadius: '8px',
        display: 'flex',
        flexDirection: 'column',
        my: 2,
        px: 1.5,
        py: 1.5,
        position: 'relative',
        width: '100%',
      }}
    >
      {/* Top Row with Edit */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          mb: 0.5,
        }}
      >
        <Typography
          variant="body1"
          sx={{
            color: '#0BE600',
            minWidth: '120px',
            fontWeight: 500,
            mr: 2,
          }}
        >
          {capitalizeWords(label)}
        </Typography>
        {items.map((item, idx) => (
          <Typography
            key={idx}
            sx={{
              // backgroundColor: '#222',
              borderRadius: 1,
              fontSize: '0.875rem',
              color: '#FFFFFF',
              minWidth: '80px',
              fontWeight: 500,
              mr: 2,
              py: 0.5,
            }}
          >
            {capitalizeWords(item.label)}
            {item.value !== undefined ? ` - ${item.value}` : ''}
          </Typography>
        ))}
        {!readonly && onEdit && (
          <Button
            variant="contained"
            color="error"
            onClick={onEdit}
            size="small"
            sx={{
              ml: 'auto',
              borderRadius: '8px',
              fontWeight: 500,
              px: 3,
              height: 32,
            }}
          >
            Edit
          </Button>
        )}
      </Box>
      {/* Service chips row (optional) */}
      {(chips ?? []).length > 0 && (
        <Stack direction="row" spacing={1} flexWrap="wrap" mb={1}>
          {(chips ?? []).map((ser, idx) => (
            <Chip
              key={idx}
              label={ser}
              sx={{
                backgroundColor: '#333',
                color: 'white',
                fontSize: '0.8rem',
                borderRadius: '6px',
                my: 1,
              }}
            />
          ))}
        </Stack>
      )}
      {/* Divider */}
      {showDivider && (
        <Box sx={{ borderTop: '1px solid #333', mt: 1, mb: 1 }} />
      )}
      {/* Comment row (optional) */}
      {comment !== undefined && (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            backgroundColor: '#333',
            borderRadius: '0 0 8px 8px',
            px: 1,
            py: 1,
          }}
        >
          <Typography
            variant="body2"
            sx={{
              color: 'lightgray',
              fontWeight: 'bold',
              whiteSpace: 'nowrap',
            }}
          >
            Comment:
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: 'white',
              flex: 1,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {comment || 'No comments provided'}
          </Typography>
        </Box>
      )}
    </Box>
  );
};
