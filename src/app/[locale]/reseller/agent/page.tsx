'use client';

import { IAgentModel } from '@/models/agent';
import agentService from '@/services/agent-service';
import { HttpStatusCode } from '@/utils/enums';
import { Card, CardBody } from '@heroui/react';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';

const Agent = () => {
  const t = useTranslations();

  const [agent, setAgent] = useState<IAgentModel | null>(null)

  useEffect(() => {
    fetchCountryAgent()
  }, []);

  const fetchCountryAgent = async () => {
    await agentService
      .getCountryAgent()
      .then((response) => {
        if (response?.data?.statusCode === HttpStatusCode.Success) {
          setAgent(response?.data?.data);
        } else {
          setAgent(null);
        }
      });
  };
  return (
    <div>
      <div className='flex justify-between items-center w-full mb-5'>
        <p className='text-2xl'>{t('agent')}</p>
      </div>
      <Card className="shadow-[0px_0px_20px_0px_#e3facc]">
        {agent ? (
          <CardBody className="p-4">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 gap-y-8">
              <div className="space-y-1">
                <label className="text-md font-medium text-gray-600">{t('first_name')}</label>
                <p className="text-gray-900">{agent?.first_name || 'N/A'}</p>
              </div>
              <div className="space-y-1">
                <label className="text-md font-medium text-gray-600">{t('last_name')}</label>
                <p className="text-gray-900">{agent?.last_name || 'N/A'}</p>
              </div>
              {agent?.email &&
                <div className="space-y-1">
                  <label className="text-md font-medium text-gray-600">{t('email')}</label>
                  <p className="text-gray-900 break-all">{agent?.email || 'N/A'}</p>
                </div>
              }
              {agent?.phone_number &&
                <div className="space-y-1">
                  <label className="text-md font-medium text-gray-600">{t('phone')}</label>
                  <p className="text-gray-900 break-all">{`+${agent?.country_code || ''} ${agent?.phone_number || ''}`.trim() || 'N/A'}</p>
                </div>
              }
              <div className="space-y-1">
                <label className="text-md font-medium text-gray-600">{t('form_address1_label')}</label>
                <p className="text-gray-900">{agent?.address_line1 || 'N/A'}</p>
              </div>
              <div className="space-y-1">
                <label className="text-md font-medium text-gray-600">{t('form_address2_label')}</label>
                <p className="text-gray-900">{agent?.address_line2 || 'N/A'}</p>
              </div>

              <div className="space-y-1">
                <label className="text-md font-medium text-gray-600">{t('form_province_label')}</label>
                <p className="text-gray-900">{agent?.province || 'N/A'}</p>
              </div>
              <div className="space-y-1">
                <label className="text-md font-medium text-gray-600">{t('form_city_label')}</label>
                <p className="text-gray-900">{agent?.city || 'N/A'}</p>
              </div>

              <div className="space-y-1">
                <label className="text-md font-medium text-gray-600">{t('form_country_label')}</label>
                <p className="text-gray-900">{agent?.country || 'N/A'}</p>
              </div>
              <div className="space-y-1">
                <label className="text-md font-medium text-gray-600">{t('form_zip_label')}</label>
                <p className="text-gray-900">{agent?.zip || 'N/A'}</p>
              </div>
            </div>
          </CardBody>
        ) : (
          <CardBody className="p-4 min-h-25 flex items-center justify-center">
              <label className="text-lg font-medium text-gray-600">{t('agent_not_available_msg')}</label>
          </CardBody>
        )}
      </Card>
    </div>
  )
}

export default Agent